import { Fragment } from 'react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from '../ui/breadcrumb'
import { Link, useLocation } from 'react-router'



export default function HeroBreadCrumbs() {
  const { pathname } = useLocation();

  const pathParts = pathname.split('/');
  const length = pathParts.length;

  function getPathName(currentPathName: string) {
    if (currentPathName === '') return 'Home';
    return currentPathName;
  }


  return <>
    <div className='py-4'>
      <Breadcrumb>
        <BreadcrumbList >
          <BreadcrumbLink render={
            <Link to={'/'}>
              Home
            </Link>}
          ></BreadcrumbLink>
          {pathParts[1] !== '' && <BreadcrumbSeparator></BreadcrumbSeparator>}
          {pathParts.map((path, index) => {
            return path !== "" &&
              <Fragment  key={`${path}${index}`}>
                <BreadcrumbItem key={`${path}${index}-item`}>
                  <BreadcrumbLink key={`${path}${index}-breadlink`} render={
                    <Link key={`${path}${index}-link`} to={'/' + path}>
                      {getPathName(path)}
                    </Link>}
                  ></BreadcrumbLink>
                </BreadcrumbItem>
                {index !== length - 1 && <BreadcrumbSeparator key={`${path}${index}-separator`}></BreadcrumbSeparator>}
              </Fragment>
          })}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  </>
}
