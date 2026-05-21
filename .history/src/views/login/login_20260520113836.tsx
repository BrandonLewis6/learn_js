import '@/views/login/index.less'
import { Form, Button, Input } from 'antd'
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { } from 'react';

function Login() {
    const [form] = Form.useForm();

    const onFinish = (values: any) => {
        console.log('Finish:', values);
    };
    return <div className="login">
        <div className="login_wrapper">
            <Form form={form} name="horizontal_login" layout="inline" onFinish={onFinish}>
                <Form.Item
                    name="username"
                    rules={[{ required: true, message: 'Please input your username!' }]}
                >
                    <Input prefix={<UserOutlined />} placeholder="Username" />
                </Form.Item>
                <Form.Item
                    name="password"
                    rules={[{ required: true, message: 'Please input your password!' }]}
                >
                    <Input prefix={<LockOutlined />} type="password" placeholder="Password" />
                </Form.Item>
                <Form.Item shouldUpdate>
                    {() => (
                        <Button
                            type="primary"
                            htmlType="submit"
                            disabled={
                                !form.isFieldsTouched(true) ||
                                !!form.getFieldsError().filter(({ errors }) => errors.length).length
                            }
                        >
                            Log in
                        </Button>
                    )}
                </Form.Item>
            </Form>
        </div>
    </div>
}

export default Login