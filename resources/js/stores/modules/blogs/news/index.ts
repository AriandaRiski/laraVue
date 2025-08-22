import { Module, VuexModule, Mutation, Action } from 'vuex-module-decorators';
import axios, {AxiosError} from "axios";

const route = 'api/blogs/news';

interface News {
    id: number;
    title: string;
    content?: string;
}

interface NewsQuery {
    [key: string]: any; // Ideally, replace any with a more specific type
}

interface AxiosErrorResponse {
    message: string;
    errors?: Record<string, string[]>;
}

@Module({ namespaced: true })
export default class NewsModule extends VuexModule {
    news_data: News[] = [];
    query: NewsQuery = {};
    loading: boolean = false;

    get newsData(): News[] {
        return this.news_data;
    }

    get newsLoading(): boolean {
        return this.loading;
    }

    @Mutation
    setData(data: News[]): void {
        this.news_data = data;
    }

    @Action
    async fetchListDataNews(): Promise<void> {
        this.context.commit('setLoading', true);
        try {
            const response = await axios.get(route, { params: this.query });
            this.context.commit('setData', response.data.data);
        } catch (error) {
            const axiosError = error as AxiosError<AxiosErrorResponse>;
            const message = axiosError.response?.data.message || axiosError.message;
            const errors = axiosError.response?.data.errors || {};
            throw new Error(message);
        } finally {
            this.context.commit('setLoading', false);
        }
    }
 }