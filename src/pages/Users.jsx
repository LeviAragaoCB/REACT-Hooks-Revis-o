import { useEffect, useState } from "react";
import { Header } from "../components/Header";

export const Users = () => {

        const [usersList, setUsersList] = useState();

        const listarUsuario = async () => {
            const response = await fetch("https://jsonplaceholder.typicode.com/users");

            const data = await response.json();

            setUsersList(data);
        };

        useEffect(() => {
            listarUsuario();
        }, []);

        return (
            <div>
                <Header />
                
                <h3 className="text-danger">Lista de usuários</h3>

                <table className="table">
                    <thead>
                        <tr>
                            <th scope="col">Nome</th>
                            <th scope="col">E-mail</th>
                            <th scope="col">Telefone</th>
                            <th scope="col">Site</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usersList &&
                            usersList.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.phone}</td>
                                    <td>{user.website}</td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        )
    }