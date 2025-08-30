import { useContext, useEffect, useState } from "react";
import LoginForm from "./components/LoginForm";
import { Context } from "./index";
import { observer } from "mobx-react-lite";
import { UserService } from "./services/UserService";
import { IUser } from "./models/IUser";

function App() {
  const { store } = useContext(Context);
  const [users, setUsers] = useState<IUser[]>([])

  useEffect(() => {
    if (localStorage.getItem("token")) {
      store.checkAuth()
    };
  }, []);

  const getUsers = async () => {
    try {
      const response = await UserService.fetchUsers();
      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  if (store.isLoading) {
    return (
      <div>
        <p>Загрузка...</p>
      </div>
    )
  }

  if (!store.isAuth) {
    return (
      <div className="App">
        <LoginForm />
        <div>
          <button onClick={getUsers}>Получить пользователей</button>
        </div>
        {users.map(user =>
          <div key={user.id}>{user.email}</div>
        )}
      </div>
    )
  };

  return (
    <div className="App">
      <h1>{store.isAuth ? `Пользователь ${store.user.email} авторизован` : "Пользователь не авторизован"}</h1>
      <p>{store.user.isActivated ? "активирован" : "не активирован"}</p>
      <button onClick={() => store.logout()}>Выйти</button>
      <div>
        <button onClick={getUsers}>Получить пользователей</button>
      </div>
      {users.map(user =>
        <div key={user.id}>{user.email}</div>
      )}
    </div>
  );
}

export default observer(App);
