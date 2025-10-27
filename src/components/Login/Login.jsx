import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
export const Login = () => {
 
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); 
    login({ email: 'usuario@test.com' }); 

    navigate('/');
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Página de Login</h2>
      <form onSubmit={handleLogin}>
        <p>Presiona "Login" para simular el inicio de sesión.</p>
        <button type="submit">Login Simulado</button>
      </form>
    </div>
  );
};