import { useState } from "react";
import { login } from "../services/authServices";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const response = await login({ email, password });
            console.log(response);
            localStorage.setItem("token", response.token);
            navigate("/dashboard");
        }
      catch (error) {
        console.error(error);
        alert("Login failed");
        localStorage.removeItem("token");
    }
}
 

return (
    <div>
        <h1>Login</h1>
        <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="submit" disabled={!email || !password}>Login</button>
        </form>
    </div>
)

}
 

export default Login;