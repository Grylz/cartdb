import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
export const GetProducts =() => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://localhost:7242/api/Products')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <ul>
      {users.map(u => (
        <li key={u.id}>{u.name} - {u.price}
        <Link to= {"/" + u.id}>Részletek</Link>
        </li>
      ))}
    </ul>
  );
}
