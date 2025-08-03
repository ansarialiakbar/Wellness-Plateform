import AuthForm from '../components/AuthForm';

function Register() {
  return (
    <div className="py-12">
      <AuthForm isRegister={true} />
    </div>
  );
}

export default Register;