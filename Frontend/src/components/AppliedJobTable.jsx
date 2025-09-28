import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
import { Badge } from './ui/badge'
import { useSelector } from 'react-redux'

const AppliedJobTable = () => {
    const {allAppliedJobs} = useSelector(store=>store.job);
    return (
        <div>
            <Table>
                <TableCaption>A list of your applied jobs</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Job Role</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {
                        allAppliedJobs.length <= 0 ? <span>You haven't applied any job yet.</span> : allAppliedJobs.map((appliedJob) => (
                            <TableRow key={appliedJob._id}>
                                <TableCell>{appliedJob?.createdAt?.split("T")[0]}</TableCell>
                                <TableCell>{appliedJob.job?.title}</TableCell>
                                <TableCell>{appliedJob.job?.company?.name}</TableCell>
                                <TableCell className="text-right"><Badge className={`${appliedJob?.status === "rejected" ? 'bg-red-400' : appliedJob.status === 'pending' ? 'bg-gray-400' : 'bg-green-400'}`}>{appliedJob.status.toUpperCase()}</Badge></TableCell>
                            </TableRow>
                        ))
                    }
                </TableBody>
            </Table>
        </div>
    )
}

export default AppliedJobTable


// import React from "react";
// import { Badge } from "./ui/badge";
// import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
// import { AlertCircle } from "lucide-react";

// import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from './ui/table'
// import { useSelector } from 'react-redux'

// const AppliedJobTable = () => {
//   const { allAppliedJobs } = useSelector((store) => store.job);

//   return (
//     <Card className="shadow-lg rounded-2xl border border-gray-200">
//       <CardHeader>
//       </CardHeader>
//       <CardContent>
//         {allAppliedJobs.length <= 0 ? (
//           <div className="flex items-center gap-3 p-6 text-gray-500">
//             <AlertCircle className="w-6 h-6 text-gray-400" />
//             <span className="text-base">
//               You haven&apos;t applied for any jobs yet.
//             </span>
//           </div>
//         ) : (
//           <Table className="rounded-lg overflow-hidden">
//             <TableCaption>A list of your applied jobs</TableCaption>
//             <TableHeader>
//               <TableRow className="bg-gray-100">
//                 <TableHead className="font-medium">Date</TableHead>
//                 <TableHead className="font-medium">Job Role</TableHead>
//                 <TableHead className="font-medium">Company</TableHead>
//                 <TableHead className="text-right font-medium">Status</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {allAppliedJobs.map((appliedJob) => (
//                 <TableRow
//                   key={appliedJob._id}
//                   className="hover:bg-gray-50 transition"
//                 >
//                   <TableCell>
//                     {appliedJob?.createdAt?.split("T")[0]}
//                   </TableCell>
//                   <TableCell className="font-semibold">
//                     {appliedJob.job?.title}
//                   </TableCell>
//                   <TableCell>{appliedJob.job?.company?.name}</TableCell>
//                   <TableCell className="text-right">
//                     <Badge
//                       className={`px-3 py-1 rounded-full text-white font-medium ${
//                         appliedJob?.status === "rejected"
//                           ? "bg-red-500"
//                           : appliedJob?.status === "pending"
//                           ? "bg-yellow-500"
//                           : "bg-green-500"
//                       }`}
//                     >
//                       {appliedJob.status.toUpperCase()}
//                     </Badge>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         )}
//       </CardContent>
//     </Card>
//   );
// };

// export default AppliedJobTable;
