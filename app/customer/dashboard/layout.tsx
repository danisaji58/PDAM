import AdminSidebar from "@/components/adminsidebar"    

export const metadata = {
   title: 'Dashboard Customer | Fooder',
   description: 'Praktikum SMK Telkom Malang',
}

type PropsLayout = {
   children: React.ReactNode
}   
const RootLayout = ({ children }: PropsLayout) => {
   return (
       <div>
        <AdminSidebar/>
        {children}</div>
   )
}
export default RootLayout