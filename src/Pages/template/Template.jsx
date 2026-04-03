
import TemplateCreate from "../../Components/template/TemplateCreate";
import TemplatesList from "../../Components/template/TemplateList";
import { Link } from "react-router";

function Templates() {
  return (
    <div className="w-full">
      <div className="  w-full flex justify-end ">
        <Link to={"/dashboard/create-template"} className="cursor-pointer">

          <button className="bg-teal-600 text-white h-10
           px-8 rounded flex justify-end items-center right-0">Add Template</button>
        </Link>
      </div>

      <section>
        <TemplatesList />
      </section>

    
    </div>
  );
}

export default Templates;
