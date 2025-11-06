import MyHeader from '../components/MyHeader';


export default function HomePage() {
    return (
        <div>
            <MyHeader email="123@gmail.com" isLoginPage={false} />
            <h1>Home Page</h1>
        </div>
    )
}