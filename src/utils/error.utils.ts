class AppError extends Error{
     statusCode:number
     status:string
     isOperational:boolean
     cause:unknown

     constructor(status:number,message:string,cause?:any){
          super(message)
         
          this.isOperational = true

          this.statusCode = status

          this.cause = cause

          this.status = `${status}`.startsWith('4')? 'Fail':'Error'
        

        Error.captureStackTrace(this,this.constructor)
     }
}

export default AppError


