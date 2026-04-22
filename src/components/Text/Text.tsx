import './Text.css'
interface Textprops{
    img:string,
    btn:string,
    title:string,
    desc:string,
}
const  Text=({img,btn,title,desc}:Textprops) =>{
  return (
    <>
     <div className='big-text' >
        <img className='img-text' src={img} />
        <div className='text-container'>
        <div className='left-text'>
        <button className='btn-text'>{btn}</button>
        <h1 className='title-text'>{title}</h1>
        </div>
        <div className='right-text'>
        <p>{desc}</p>
       </div>
       </div>
     </div>
    </>
  )
}

export default Text