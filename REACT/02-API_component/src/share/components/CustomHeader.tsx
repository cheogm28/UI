interface Props {
    title: string,
    subtitle:string
}

export default function CustomHeader({title, subtitle}:Props){
    return <>
    <h1>{title}</h1>
    <p>{subtitle}</p>
    </>
}