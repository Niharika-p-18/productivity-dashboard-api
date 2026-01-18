const baseUrl = 'http://localhost:3000/api';

async function runTests() {
    console.log('--- Starting Verification ---');

    // 1. Register
    console.log('\n> Registering User...');
    const username = 'testuser_' + Date.now();
    const email = `test_${Date.now()}@example.com`;
    const password = 'password123';

    let token = '';

    try {
        const regRes = await fetch(`${baseUrl}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });
        const regData = await regRes.json();
        console.log('Register Response:', regRes.status, regData);

        // 2. Login
        console.log('\n> Logging In...');
        const loginRes = await fetch(`${baseUrl}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const loginData = await loginRes.json();
        console.log('Login Response:', loginRes.status, loginData.message);
        token = loginData.token;

        if (!token) throw new Error('No token received');

        // 3. Create Task
        console.log('\n> Creating Task...');
        const taskRes = await fetch(`${baseUrl}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                title: 'Test Task',
                description: 'This is a test task',
                priority: 'High',
                deadline: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
                tags: 'work,urgent'
            })
        });
        const taskData = await taskRes.json();
        console.log('Create Task Response:', taskRes.status, taskData);
        const taskId = taskData.id;

        // 4. Get Tasks
        console.log('\n> Fetching Tasks...');
        const getTasksRes = await fetch(`${baseUrl}/tasks`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const tasks = await getTasksRes.json();
        console.log('Get Tasks Response:', getTasksRes.status, 'Count:', tasks.length);
        console.log('First Task:', tasks[0]);

        // 5. Get Dashboard Stats
        console.log('\n> Fetching Dashboard Stats...');
        const statsRes = await fetch(`${baseUrl}/dashboard/stats`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const stats = await statsRes.json();
        console.log('Dashboard Stats:', statsRes.status, stats);

    } catch (error) {
        console.error('Verification Failed:', error);
    }
}

runTests();
