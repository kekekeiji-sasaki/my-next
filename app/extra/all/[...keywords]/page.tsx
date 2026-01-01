type ParamAllPageProps = {
    params: Promise<{ keywords: string[] }>
};

export default async function ParamAllPage({ params }: ParamAllPageProps) {
    const { keywords } = await params;
    console.log(keywords);
    return <p>渡されたキーワード：{keywords.join()}</p>;
}