
import Image from "next/image";
import Discover from "@/components/Discover";
import Easy from "@/components/Easy";
import Work from "@/components/Work";
import Logo from "@/components/Logo";
import Hero from "@/components/Hero";
import Book from "@/components/Book";



export default function Home() {
  return (
  <>
    <head>
      <title>Oyster Website</title>
      <meta name="desciption" content="" />
      <link rel="icon" href="/favicon.ico" />



    </head>
   <Hero/>  
        <Logo/> 
        <Easy />
       <Discover /> 
          <Work /> 
          < Book />    

       
</>
)
}





