import AuthForm from '../components/AuthForm';

function Login() {
  return (
    <div className="py-12">
      <AuthForm isRegister={false} />
    </div>
  );
}

export default Login;