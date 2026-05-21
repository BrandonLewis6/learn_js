import { LockOutlined, UserOutlined } from '@ant-design/icons';
// import { Button, Form, Input } from 'antd';
import { Button, Form, Input } from 'antd';
import styles from '@/views/login/index.module.less';
// import useToken from 'antd/es/theme/useToken';

// const { token } = useToken();


function Login() {
    const onFinish = (values: any) => {
        console.log('Received values of form: ', values);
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
                    name="username"
                    rules={[{ required: true, message: 'Please input your Username!' }]}
                >
                    <Input prefix={<UserOutlined />} placeholder="Username" />
                </Form.Item>
                <Form.Item
                    name="password"
                    rules={[{ required: true, message: 'Please input your Password!' }]}
                >
                    <Input prefix={<LockOutlined />} type="password" placeholder="Password" />
                </Form.Item>

                <Form.Item>
                    {/* <Button block type="primary" htmlType="submit" style={{ backgroundColor: token.colorPrimary }}>
                        Log in
                    </Button> */}
                </Form.Item>
            </Form>
        </div>

    </div>
}

export default Login