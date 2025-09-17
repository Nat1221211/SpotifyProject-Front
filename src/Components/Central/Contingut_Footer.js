import RedsSocials from './Icone_Reds_Socials'
import Insta from '../svg/svg_insta'


function Contingut_Footer() {
  return (
                <div class="boxfooter1">
                    <div class="boxfooter2">
                        <div class="infofooterbox">
                            <div class="llistesinfo">
                                <div class="divllistesinfo">
                                        <ul class="unordlist">
                                            <li><p class="listinfotitle">Empresa</p></li>
                                            <li><a class="listinfoapart" href="">Acerca de</a></li>
                                            <li><a class="listinfoapart" href="">Empleo</a></li>
                                            <li><a class="listinfoapart" href="">For the Record</a></li>
                                        </ul>
                                </div>
                                <div class="divllistesinfo">
                                        <ul class="unordlist">
                                            <li><p class="listinfotitle">Comunidades</p></li>
                                            <li><a class="listinfoapart" href="">Para Artistas</a></li>
                                            <li><a class="listinfoapart" href="">Desarrolladores</a></li>
                                            <li><a class="listinfoapart" href="">Publicidad</a></li>
                                            <li><a class="listinfoapart" href="">Inversores</a></li>
                                            <li><a class="listinfoapart" href="">Proveedores</a></li>
                                        </ul>
                                </div>
                                <div class="divllistesinfo">
                                        <ul class="unordlist">
                                            <li><p class="listinfotitle">Enlaces útiles</p></li>
                                            <li><a class="listinfoapart" href="">Asistencia</a></li>
                                            <li><a class="listinfoapart" href="">App gratis para mobil</a></li>
                                        </ul>
                                </div>
                                <div class="divllistesinfo">
                                        <ul class="unordlist">
                                            <li><p class="listinfotitle">Planes de Spotify</p></li>
                                            <li><a class="listinfoapart" href="">Premium Individual</a></li>
                                            <li><a class="listinfoapart" href="">Premium Duo</a></li>
                                            <li><a class="listinfoapart" href="">Premium Familiar</a></li>
                                            <li><a class="listinfoapart" href="">Premium para Estudiantes</a></li>
                                            <li><a class="listinfoapart" href="">Spotify Free</a></li>
                                        </ul>
                                </div>
                            </div>
                            <div class="redssocials">
                                <RedsSocials svg1={<Insta className='svg'/>} claseref="insta reds" referencia=""/>
                                <a class="twitter reds" href="">
                                    <svg  class="svg" data-encore-id="icon" role="img" aria-hidden="true" viewBox="0 0 16 16"><path d="M13.54 3.889a2.968 2.968 0 0 0 1.333-1.683 5.937 5.937 0 0 1-1.929.738 2.992 2.992 0 0 0-.996-.706 2.98 2.98 0 0 0-1.218-.254 2.92 2.92 0 0 0-2.143.889 2.929 2.929 0 0 0-.889 2.15c0 .212.027.442.08.691a8.475 8.475 0 0 1-3.484-.932A8.536 8.536 0 0 1 1.532 2.54a2.993 2.993 0 0 0-.413 1.523c0 .519.12 1 .361 1.445.24.445.57.805.988 1.08a2.873 2.873 0 0 1-1.373-.374v.04c0 .725.23 1.365.69 1.92a2.97 2.97 0 0 0 1.739 1.048 2.937 2.937 0 0 1-1.365.056 2.94 2.94 0 0 0 1.063 1.5 2.945 2.945 0 0 0 1.77.603 5.944 5.944 0 0 1-3.77 1.302c-.243 0-.484-.016-.722-.048A8.414 8.414 0 0 0 5.15 14c.905 0 1.763-.12 2.572-.361.81-.24 1.526-.57 2.147-.988a9.044 9.044 0 0 0 1.683-1.46c.5-.556.911-1.155 1.234-1.798a9.532 9.532 0 0 0 .738-1.988 8.417 8.417 0 0 0 .246-2.429 6.177 6.177 0 0 0 1.508-1.563c-.56.249-1.14.407-1.738.476z"></path></svg>
                                </a>
                                <a class="facebook reds" href="">
                                    <svg  class="svg" data-encore-id="icon" role="img" aria-hidden="true" viewBox="0 0 16 16"><path d="M16 8a8 8 0 1 0-9.25 7.903v-5.59H4.719V8H6.75V6.237c0-2.005 1.194-3.112 3.022-3.112.875 0 1.79.156 1.79.156V5.25h-1.008c-.994 0-1.304.617-1.304 1.25V8h2.219l-.355 2.313H9.25v5.59A8.002 8.002 0 0 0 16 8z"></path></svg>
                                </a>
                            </div>
                        </div>
                        <div class="divfootertext">
                            <p class="footertext">© 2024 Spotify AB</p>
                        </div>
                    </div>
                </div>
  );
}

export default Contingut_Footer;
