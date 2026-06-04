

function  ListsComponent (){
    return(
        <div>
            <h2>Упорядочный список</h2>
            <ol>
                <li>Фрукты
                <ol>
                    <li>Банан</li>
                    <li>Груша</li>
                </ol>
                   </li>
                   <li>Овощи</li>
            </ol>
            <h3>Неупорядочный список</h3>
            <ul>
                <li>Животные

                    <ul>
                        <li>Собака</li>
                        <li>Кошка</li>
                    </ul>
                </li>
                <li>Птицы</li>

            </ul>

        </div>
    )
}

export default ListsComponents ;