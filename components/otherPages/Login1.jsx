import React from 'react'

const Login1 = () => {
  return (
    <section className='container'>
        <div className='row content d-flex justify-content-center'>
            <div className='col-md-5'>
                <div className='box-shadow bg-white p-4'>
                    <h3 className='mb-4 text-center fs-1'>Login</h3>
                    <form className='mb-3'>
                        <div className='form-floating mb-3'>
                            <input type="email" className='form-control rounded-0 ' id="floatingInput" placeholder='name@example.com'/>
                            <label htmlFor="floatingInput">Email</label>
                        </div>
                        <div className='form-floating mb-3'>
                            <input type="password" className='form-control rounded-0' id='floatingPassword' placeholder='password'/>
                            <label htmlFor="floatingPassword">Password</label>
                        </div>
                        <div className='form-check mb-3'>
                            <input type="checkbox" className='form-check-input' id='autoSizingCheck2' />
                            <label htmlFor="" className='form-check-label'>Remember me</label>
                        </div>
                        <div className='d-grid gap-2 mb-3'>
                            <button type='button' className='btn btn-dark btn-lg border-0 rounded-0'>Login</button>
                        </div>
                        <div className='forgot-password-link mb-3 text-right'>
                            <a href="" title='Forgot Password' className='text-decoration-none'>Forgot Password?</a>
                        </div>
                    </form>
                </div>

            </div>

        </div>
    </section>
  )
}

export default Login1
