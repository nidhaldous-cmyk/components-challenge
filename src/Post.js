export default function Post({postName="no title",postBody="no info "}){
    return (
        <div style={{
            margin:"25px", padding : "10px" , border:"solid teal 5px" 
        }}>
            <h2>{postName}</h2>
            <hr/>
            <p>{postBody}</p>
        </div>
    );
}