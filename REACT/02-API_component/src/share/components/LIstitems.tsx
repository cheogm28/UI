interface Props {
    items: string[],
    handleClick: Function
}

export default function ListItems({items, handleClick}: Props) {
    return (
        <div className="previous-searches">
            <h2> Search History </h2>
            <ul className="previous-searches-list">
                {
                    items.map(item => (
                        <li key={item} onClick={() => handleClick(item)}>{item}</li>
                    ))
                }
            </ul>
        </div>);
}