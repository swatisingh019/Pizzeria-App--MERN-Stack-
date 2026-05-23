import { useState } from "react";
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function Login() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("http://localhost:8081/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const data = await res.json();
        console.log(data);

        if (data.token) {
            localStorage.setItem("token", data.token);
            alert("Login Successful");
            navigate("/");
        }
        else {
            alert(data);
        }
    };

    return (

        <div
            className="d-flex justify-content-center align-items-center"
            style={{ height: "100vh", backgroundColor:"aliceblue" }}
        >

            <div
                className="card shadow p-4"
                style={{ width: "400px", borderRadius: "15px" }}
            >

                <h2 className="text-center mb-4">
                    Login
                </h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label className="form-label">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Enter Email"
                            onChange={handleChange}
                        />

                    </div>

                    <div className="mb-3">

                        <label className="form-label">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            placeholder="Enter Password"
                            onChange={handleChange}
                        />

                    </div>

                    <button
                        type="submit"
                        className="btn btn-warning w-100"
                    >
                        Login
                    </button>
                </form>

                <div className="text-center mt-3">
                        <p>
                            Don't have an account?
                        </p>
                        <button
                            className="btn btn-outline-dark"
                            onClick={() => navigate("/register")}
                        >
                            Register
                        </button>
                    </div>

            </div>

        </div>

    );
}

export default Login;