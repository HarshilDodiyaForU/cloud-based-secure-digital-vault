export default function FileCard({file}){

return(

<div className="file-card">

<div className="file-left">

<div className="file-icon">📄</div>

<div>

<h4>{file.fileName}</h4>

<p>Size: {file.fileSize}</p>

</div>

</div>

<div className="file-menu">

<button>⋮</button>

</div>

</div>

)
}