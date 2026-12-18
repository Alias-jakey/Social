import { faBookmark, faEllipsis, faFlag, faPen } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {AlertDialog, Button, Dropdown, useOverlayState} from "@heroui/react";
import { Link } from "react-router-dom";

interface postHeader {
    _id : string
     , 
     photo : string
     , createdAt : string
     , username: string,
     userId : string,
     setEdit: React.Dispatch<React.SetStateAction<boolean>> ,
     removePost : ()=> void ,
}

export default function PostHeader({_id , photo , createdAt , username , userId , setEdit  , removePost } : postHeader ){
    const date = new Date(createdAt)
    const state = useOverlayState({
        defaultOpen : false,
        onOpenChange : (isOpen)=>{console.log(isOpen)}
    })
    function openDeleteDialogHandler(){
        state.open()
    }
    function closeDeleteDialogHandler(){
        state.close()
    }
    return (
        <div className="flex items-center justify-between w-full px-4">
                        <div className="flex items-center justify-start" >
                            <Link to={`/Social/Profile/${_id}`}>
                                <img src={photo} alt={username} className="size-[2rem] rounded-full bg-gray-600/50"/>
                            </Link>
                            <div className="flex flex-col items-start justify-center mx-2" user-id={_id}>
                                <span className="font-bold text-sm text-black">{username}</span>
                                <span className="text-xs text-gray-600/80">{
                                    `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`
                                }</span>
                            </div>
                        </div>
                         <Dropdown >
                            <Button aria-label="Menu" className={"bg-gray-300"}>
                                <FontAwesomeIcon icon={faEllipsis} className="text-black" />
                            </Button>
                            <Dropdown.Popover className={"rounded-lg"}>
                                <Dropdown.Menu className="bg-gray-200 m-0 p-0 rounded-none">
                                    <Dropdown.Item className="rounded-none bg-yellow-300/20 transition-all duration-300 hover:bg-yellow-300/50" >
                                        <div className="flex items-center justify-center">
                                            <FontAwesomeIcon icon={faBookmark} className="text-gray-600"/>
                                            <label className="text-md mx-2 text-gray-800 ">Bookmark Post</label>
                                        </div>
                                    </Dropdown.Item>
                                    <Dropdown.Item className="rounded-none bg-red-600/20 transition-all duration-300 hover:bg-red-600/50">
                                        <div className="flex items-center justify-center">
                                            <FontAwesomeIcon icon={faFlag} className="text-gray-600"/>
                                            <label className="text-md mx-2 text-gray-800 ">Report Abuse</label>
                                        </div>
                                    </Dropdown.Item>
                                    {userId == _id && (
                                        <>
                                        <Dropdown.Item onClick={()=>{setEdit(true)}} >
                                            <div className="flex items-center justify-center">
                                            <FontAwesomeIcon icon={faPen} className="text-gray-600"/>
                                            <label className="text-md mx-2 text-gray-800 ">Edit Post</label>
                                        </div>
                                        </Dropdown.Item>
                                        <Dropdown.Item onClick={openDeleteDialogHandler}>
                                            <AlertDialog defaultOpen={false} isOpen={state.isOpen}>
      <Button variant="danger">Delete Post</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger onClick={closeDeleteDialogHandler} />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete Post permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete the post and all of its
                data. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary" onClick={closeDeleteDialogHandler}>
                Cancel
              </Button>
              <Button slot="close" variant="danger" onClick={()=>{removePost();closeDeleteDialogHandler()}}>
                Delete Project
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
                                        </Dropdown.Item>
                                        </>
                                    )}
                                </Dropdown.Menu>
                            </Dropdown.Popover>
                        </Dropdown>
                    </div>
    )
}