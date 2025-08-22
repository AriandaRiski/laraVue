import { Module, VuexModule, Mutation, Action } from 'vuex-module-decorators';
import axios, { AxiosError } from 'axios';
import { serialize } from 'object-to-formdata';

const route = 'api/blogs/news';

// Define the structure of the entry object
interface Entry {
    id: number | null;
}

// Define the state object
interface State {
    entry: Entry;
    lists: any[];
    processing: boolean;
    loading: boolean;
}


@Module({ namespaced: true })
export default class NewsSingleModule extends VuexModule implements State { }
