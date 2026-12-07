// Firebase is loaded on demand, so it never slows down the first paint.
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const isFirebaseReady = Boolean(config.apiKey && config.projectId)

let connection

function connect() {
  connection ??= Promise.all([import('firebase/app'), import('firebase/firestore')]).then(
    ([{ initializeApp }, store]) => {
      const db = store.getFirestore(initializeApp(config))
      const emulator = import.meta.env.VITE_FIRESTORE_EMULATOR
      if (emulator) {
        const [host, port] = emulator.split(':')
        store.connectFirestoreEmulator(db, host, Number(port))
      }
      return { db, store }
    },
  )
  return connection
}

// Calls onNotes with the latest notes, now and whenever they change.
// Returns a function that stops listening.
export function watchNotes(onNotes, onError) {
  let stopped = false
  let stop = () => {}
  connect()
    .then(({ db, store }) => {
      if (stopped) return
      const latest = store.query(
        store.collection(db, 'guestbook'),
        store.orderBy('createdAt', 'desc'),
        store.limit(40),
      )
      stop = store.onSnapshot(
        latest,
        (snapshot) =>
          onNotes(
            snapshot.docs.map((doc) => {
              const data = doc.data({ serverTimestamps: 'estimate' })
              return { id: doc.id, ...data, createdAt: data.createdAt?.toDate() }
            }),
          ),
        onError,
      )
    })
    .catch(onError)
  return () => {
    stopped = true
    stop()
  }
}

async function add(name, data) {
  const { db, store } = await connect()
  const write = store.addDoc(store.collection(db, name), {
    ...data,
    createdAt: store.serverTimestamp(),
  })
  // Firestore queues writes forever while offline, so give up waiting after 12s.
  const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 12000))
  await Promise.race([write, timeout])
}

export const addNote = (note) => add('guestbook', note)
export const sendMessage = (message) => add('messages', message)
