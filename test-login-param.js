// 登录参数测试脚本
// 此脚本用于测试登录接口的参数名是否正确

// 定义测试函数
async function testLoginParams() {
    console.log('开始测试登录参数...');

    // 测试使用userAccount参数
    try {
        console.log('测试1: 使用userAccount参数');
        const response = await fetch('http://localhost:8123/api/user/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({
                userAccount: 'testUser',
                password: 'testPassword'
            })
        });

        console.log('响应状态:', response.status);
        const result = await response.json();
        console.log('响应数据:', result);
    } catch (error) {
        console.error('测试1失败:', error);
    }

    // 间隔1秒后测试使用account参数
    setTimeout(async () => {
        try {
            console.log('\n测试2: 使用account参数');
            const response = await fetch('http://localhost:8123/api/user/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    account: 'testUser',
                    password: 'testPassword'
                })
            });

            console.log('响应状态:', response.status);
            const result = await response.json();
            console.log('响应数据:', result);
        } catch (error) {
            console.error('测试2失败:', error);
        }
    }, 1000);
}

// 执行测试
testLoginParams();