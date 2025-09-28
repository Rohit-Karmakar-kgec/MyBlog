import { Client, Account, ID } from "appwrite";
import conf from "../conf/conf";

class AuthService {
    client = new Client();
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);

        this.account = new Account(this.client);
    }

    async createAccount({ email, password, name }) {
        try {
            const user = await this.account.create({
                userId: ID.unique(),
                email: email,
                password: password,
                name: name
            });
            if (user) {
                // login
                return this.login(email, password)
            } else {
                return user
            }
        } catch (error) {
            throw error
        }
    }

    async login(email, password) {
        try {
            return await this.account.createEmailPasswordSession({
                email: email,
                password: password
            });

        } catch (error) {
            throw error
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            // Not logged in
            console.log("Appwrite service :: getUserStatus :: error", error);
            
        }

    }

    async logout() {
        try {
            return await this.account.deleteSessions()
        } catch (error) {
            throw error
        }
    }
}

const authService = new AuthService();
export default authService;