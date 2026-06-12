import { Spin } from "antd";

export default function Loading({ tip = "Loading..." }: { tip?: string }) {
    return <div className="request-loading"><Spin size="large" description={tip} /></div>
}