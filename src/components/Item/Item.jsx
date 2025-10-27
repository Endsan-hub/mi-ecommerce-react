import { Link } from 'react-router-dom';

export const Item = ({ producto }) => {
  return (

    <div style={{ border: '1px solid #ddd', padding: '10px', width: '250px', textAlign: 'center' }}>
      
      <img src={producto.image} alt={producto.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
      <h3>{producto.title}</h3>
      <p>${producto.price}</p>
      
      <Link to={`/producto/${producto.id}`}>
        Ver detalle
      </Link>
    </div>
  );
};