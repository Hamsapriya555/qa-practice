import { test, expect } from '@playwright/test';

const baseURL = 'https://jsonplaceholder.typicode.com';

test('GET all posts', async ({ request }) => {
    const response = await request.get(
        `${baseURL}/posts`
    );

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.length).toBe(100);
});

test('GET single post', async ({ request }) => {
    const response = await request.get(
        `${baseURL}/posts/1`
    );

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.id).toBe(1);
});

test('POST create post', async ({ request }) => {
    const response = await request.post(
        `${baseURL}/posts`,
        {
            data: {
                title: 'QA Automation',
                body: 'Playwright API Testing',
                userId: 1
            }
        }
    );

    expect(response.status()).toBe(201);

    const data = await response.json();

    expect(data.title).toBe('QA Automation');
});

test('GET invalid post', async ({ request }) => {
    const response = await request.get(
        `${baseURL}/posts/9999`
    );

    expect(response.status()).toBe(404);
});