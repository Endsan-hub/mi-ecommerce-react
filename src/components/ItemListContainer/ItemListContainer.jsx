import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ItemList } from '../ItemList/ItemList';
export const ItemListContainer = () => {

  const [productos, setProductos] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);     
  
  const { idCategoria } = useParams();

  useEffect(() => {
    setLoading(true);
    setError(null);

    const url = idCategoria 
      ? `https://fakestoreapi.com/products/category/${idCategoria}`
      : 'https://fakestoreapi.com/products';

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
  
        setProductos(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });

  }, [idCategoria]);
  
  if (loading) {
    return <div>Cargando productos...</div>;
  }

  if (error) {
    return <div>Error al cargar productos: {error}</div>;
  }

  return (
    <div>
      <ItemList productos={productos} />
    </div>
  );
};