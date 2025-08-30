import { $api } from "../http";
import { IUser } from "../models/IUser";
import type { AxiosResponse } from "axios";


export class UserService {
    static async fetchUsers(): Promise<AxiosResponse<IUser[]>> {
        return $api.get<IUser[]>("users");
    }
}