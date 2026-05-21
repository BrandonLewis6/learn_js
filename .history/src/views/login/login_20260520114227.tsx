import '@/views/login/index.less'
import { Form, Button, Input } from 'antd'
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { useState, useEffect } from 'react';

function Login() {
    const [form] = Form.useForm();
    const [clientReady, setClientReady] = useState<boolean>(false);

    // To disable submit button at the beginning.
    useEffect(() => {
        setClientReady(true);
    }, []);

    const onFinish = (values: any) => {
        console.log('Finish:', values);
    };
    return <div className="login">
        <div className="login_wrapper">
        </div>
        
    </div>
}

export default Login