import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const stats = [
  {
    title: "Empresas",
    value: "0",
  },
  {
    title: "Clientes",
    value: "0",
  },
  {
    title: "Mensajes",
    value: "0",
  },
  {
    title: "Bots activos",
    value: "0",
  },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Dashboard</h1>

        <p className="text-gray-500 mt-2">
          Bienvenido a NDI AI.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-4xl font-bold">
                {item.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;