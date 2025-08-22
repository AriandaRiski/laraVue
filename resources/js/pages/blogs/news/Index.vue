<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/vue3';

import Table from '@/components/Table.vue';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'News',
        href: '/blogs/news',
    },
];

const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'description', label: 'Description' },
];

import { ref, onMounted } from 'vue';

const rows = ref<Array<{ id: number; name: string; description: string }>>([]);
const loading = ref(true);

onMounted(() => {
    setTimeout(() => {
        rows.value = [
            { id: 1, name: 'Kategori A', description: 'Deskripsi kategori A' },
            { id: 2, name: 'Kategori B', description: 'Deskripsi kategori B' },
            { id: 3, name: 'Kategori C', description: 'Deskripsi kategori C' },
        ];
        loading.value = false;
    }, 1500);
});
</script>

<template>
    <Head title="Category" />

    <AppLayout :breadcrumbs="breadcrumbs">
        <div class="p-4">
            <Table :columns="columns" :rows="rows" :loading="loading">
                <template #name="{ row }">
                    <span class="font-semibold text-blue-600">{{ row.name }}</span>
                </template>
            </Table>
        </div>
    </AppLayout>
</template>
