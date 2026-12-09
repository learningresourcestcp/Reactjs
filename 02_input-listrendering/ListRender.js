export default function ListRender() {

    const ItemList =["red","blue","Black","green","White"];

  return (
    <ul>
     {ItemList.map((itm,ind)=>{
        return <li key={ind}>{itm}</li>
     })}
    </ul>
  );
}
//  <li>item-1</li>
//       <li>item-2</li>
//       <li>item-3</li>
//       <li>item-4</li>
//       <li>item-5</li>