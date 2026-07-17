import Tagbutton from "./Tagbutton";

export default function SideMenu(){

    const categories = [ 
        {
            id : 1 ,
            title : "the most reading" ,
             c :(<div><span>😁​😁​😁​</span></div>)
        },
        {
            id : 2 ,
            title : "the most reading" ,
            c :(<div><span>👌​</span></div>)
        },
        {
            id : 3 ,
            title : "the most reading" ,
             c :(<div><span>😁​😁​😁​</span></div>),

        },
        {
            id : 4 ,
            title : "the most reading" ,
             c :(<div><img style={{width:"100px" , height:"60px"}}src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2LaOjxZYI96SSS-WfCdVbs3TMNtLClVyvLhZj0ZsrLg&s=10"/></div>),

        }
    ]
    const categorylist = categories.map((category)=>{
        return <Tagbutton key={category.id} title={category.title} >{category.c}</Tagbutton>
    })
    return (
  <div style={{margin:"25px ", border:"solid teal 5px"}}> 
     {categorylist}

     {/* <Tagbutton title="the most reading ">
      <div><span>😁​😁​😁​</span></div>
      </Tagbutton>
     <Tagbutton title="the most liked ">
      <img style={{width:"100px" , height:"60px"}} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2LaOjxZYI96SSS-WfCdVbs3TMNtLClVyvLhZj0ZsrLg&s=10"/>
      </Tagbutton>
     <Tagbutton title="special">
      <h1>click me </h1>
      <span>👌​</span>
      </Tagbutton>
      <Tagbutton title=""/>
    */ }

</div>
    );
}