
import Loading from "./loading";
import { createRoot } from "react-dom/client";
import "./index.less";

// createRoot(document.getElementById('root')!).render(

let count = 0;
let loadingNode: HTMLDivElement | null = null;

export const showLoading = (tip?: string) => {
    if (count === 0) {
        loadingNode = document.createElement('div');
        loadingNode.id = 'loading';
        document.body.appendChild(loadingNode);
        createRoot(loadingNode).render(<Loading tip={tip} />);
    }
    count++;
}

export const hideLoading = () => {
    count--;
    if (count <= 0) {
        count = 0;
        loadingNode?.remove();
        loadingNode = null;
    }
}
