import { getDatabase, ref, set } from 'firebase/database';
import { app } from './firebase';

const db = getDatabase(app);

export default function App() {
  const putData = () => {
    set(ref(db, "users/hemu"), {
      id: 1,
      name: 'Hemu',
      age: 18,
    })
  }

  return (
    <div>
      <h2>Firebase Database Example</h2>
      <button onClick={putData}>Put Data to Firebase</button>
    </div>
  )
}
