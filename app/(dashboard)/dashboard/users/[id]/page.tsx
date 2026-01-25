import Link from "next/link";

const UserDetail = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <div>
      <p>User Detail for #{id}</p>
      <ul>
        <li>
          <Link href={`/dashboard/users/1`}>User 1</Link>
        </li>
        <li>
          <Link href={`/dashboard/users/2`}>User 2</Link>
        </li>
        <li>
          <Link href={`/dashboard/users/3`}>User 3</Link>
        </li>
        <li>
          <Link href={`/dashboard/users/4`}>User 4</Link>
        </li>
      </ul>
    </div>
  );
};

export default UserDetail;
