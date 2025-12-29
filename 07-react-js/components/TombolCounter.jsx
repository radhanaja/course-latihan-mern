function TombolCounter() {
    const [jumlah, setJumlah] = React.useState(0);
    const [like, setLike] = React.useState(0);

    return (
        <div classname="container mt-4">
            <h1>Tombol Counter</h1>
            <h5>Jumlah: {jumlah}</h5>
            <button ClassName= "btn btn-primary me-2"onClick={() => setJumlah(jumlah + 1)}>Tambah</button>
            <button ClassName= "btn btn-secondary"onClick={() => setJumlah(jumlah - 1)}>Kurang</button>
            <button ClassName="btn btn-dark mt-4 d-block"onClick={()=>setLike(like + 1)}>Like {like}</button>
        </div>
    )
}