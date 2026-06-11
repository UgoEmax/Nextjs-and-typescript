import env from "@/lib/env";

const page = () => {
  return (
    <div>
      <p>API URL: {env.apiUrl}</p>
    </div>
  )
}

export default page
