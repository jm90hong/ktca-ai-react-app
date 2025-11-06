import MyHeader from '../components/MyHeader';

export default function LoginPage() {
    return (
        <div>
            <MyHeader email="456@gmail.com" isLoginPage={true} />
            <h1>Login Page</h1>
        </div>
    )
}