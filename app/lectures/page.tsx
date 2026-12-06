import { lectures } from "@/lib/data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function LecturesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Lectures</h1>
      <div className="overflow-x-auto rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Course</TableHead>
              <TableHead>Instructor</TableHead>
              <TableHead>Day</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Hall</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lectures.map((l) => (
              <TableRow key={l.id}>
                <TableCell className="font-medium">{l.course}</TableCell>
                <TableCell>{l.instructor}</TableCell>
                <TableCell>{l.day}</TableCell>
                <TableCell>{l.time}</TableCell>
                <TableCell>{l.hall}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
