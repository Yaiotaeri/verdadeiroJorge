import MyMenu from "../../components/MyMenu/App";
import MyBg from "../../components/MyBg/App"
import ContainerProducts from "../../components/ContainerProducts/App";
import Cart from "../../components/Cart/App";

export default function PageProducts(){

    return(

        <MyBg>
            <MyMenu/>

            <ContainerProducts/>

            <Cart/>
        </MyBg>
    )
}