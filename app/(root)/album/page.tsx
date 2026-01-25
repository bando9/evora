import Image from "next/image";

async function Album() {
  const response = await fetch("https://jsonplaceholder.typicode.com/photos");
  if (!response.ok) throw new Error("Failed to fetch data");
  const albums = await response.json();

  return (
    <div>
      <div>
        {albums.map((album: { id: number; title: string; url: string }) => (
          <div key={album.id}>
            <h3>{album.title}</h3>
            <Image src={album.url} width={100} height={100} alt={album.title} />
          </div>
        ))}
      </div>
    </div>
  );
}
export default Album;
