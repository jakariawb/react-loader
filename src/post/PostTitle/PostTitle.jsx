import { Link } from "react-router-dom";




const PostTitle = ({item}) => {
    
    const {id, title} = item
    return (
        <div className="border-red-200 border-4 py-5 px-5 rounded-3xl text-center gap-4 grid">
            <h1>{}</h1>
            <h1>{title}</h1>
            <Link to={`/posts/${id}`}>
            <button className="btn">Mor</button>
            </Link>
        </div>
    );
};

export default PostTitle;