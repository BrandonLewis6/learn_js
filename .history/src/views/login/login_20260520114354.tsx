import '@/views/login/index.less'
import { Form, Button, Input } from 'antd'
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Checkbox, Flex, Form, Input } from 'antd';

function Login() {
    const onFinish = (values: any) => {
        console.log('Received values of form: ', values);
    };
    return <div className="login">
        <div className="login_wrapper">
    
        </div>

    </div>
}

export default Login