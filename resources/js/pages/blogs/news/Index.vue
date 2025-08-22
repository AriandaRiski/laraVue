<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/vue3';
import { useStore } from 'vuex';
import { ref, onMounted } from 'vue';
import { Plus } from 'lucide-vue-next';

import Table from '@/components/Table.vue';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'News',
        href: '/blogs/news',
    },
];

const columns = [
    { key: 'id', label: 'ID' },
    { key: 'title', label: 'Title' },
    { key: 'content', label: 'Content' },
    { key: 'category_id', label: 'Category' },
    //{ key: 'category.name', label: 'Category' },
    { key: 'status', label: 'Status' },
    { key: 'published_at', label: 'Published At' },
];

const store = useStore();
const rows = ref<Array<{ id: number; title: string; description: string }>>([]);
const loading = ref(true);

async function fetchNews() {
    loading.value = true;
    await store.dispatch('Blogs/News/BlogNewsModule/fetchListDataNews');
    rows.value = store.getters['Blogs/News/BlogNewsModule/newsData'];
    loading.value = false;
}

onMounted(() => {
    fetchNews();
});

function goToCreate() {
    router.visit('/blogs/news/create');
}

</script>

<template>
    <Head title="News" />

    <AppLayout :breadcrumbs="breadcrumbs">
        <div class="p-4">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-lg font-bold">News List</h2>
                <button @click="goToCreate" class="flex items-center px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"><component :is="Plus" class="mr-2"/> Create News</button>
            </div>
            <Table :columns="columns" :rows="rows" :loading="loading">
                <template #title="{ row }">
                    <span class="font-semibold text-blue-600">{{ row.title }}</span>
                </template>
            </Table>
        </div>
    </AppLayout>
</template>
