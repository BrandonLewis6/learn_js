import { useState } from 'react';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Form, Input, message } from 'antd';
import styles from '@/views/login/index.module.less';
import useToken from 'antd/es/theme/useToken';
import api from '@/api';
import type { Login as LoginTypes } from '@/types/api';
import store from '@/store';



function Login() {
    const [, token] = useToken();
    const [loading, setLoading] = useState(false);
    const onFinish = async (values: LoginTypes.LoginRequest) => {
        setLoading(true);
        api.login(values).then((data) => {
            localStorage.setItem('token', data.token);
            store.token = data.token;
            message.success('登录成功');
            const callback = new URLSearchParams(location.search).get('callback')
            location.href = callback || '/';
            console.log(data)
        }).catch((err) => {
            message.error(err?.msg || String(err));
        }).finally(() => setLoading(false));

    };
    return <div className={styles.login}>
        <div className={styles.loginWrapper}>
            <div className={styles.title}>系统登录</div>
            <Form
                name="login"
                initialValues={{ remember: true }}
                style={{ maxWidth: 600 }}
                onFinish={onFinish}
            >
                <Form.Item
                    name="userName"
                    rules={[{ required: true, message: 'Please input your Username!' }]}
                >
                    <Input prefix={<UserOutlined />} placeholder="Username" />
                </Form.Item>
                <Form.Item
                    name="userPwd"
                    rules={[{ required: true, message: 'Please input your Password!' }]}
                >
                    <Input prefix={<LockOutlined />} type="password" placeholder="Password" />
                </Form.Item>

                <Form.Item>
                    <Button block type="primary" htmlType="submit" loading={loading} style={{ backgroundColor: token.colorPrimary }}>
                        Log in
                    </Button>
                </Form.Item>
            </Form>
        </div>

    </div>
}

export default Login