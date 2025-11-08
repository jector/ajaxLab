$("#search").on('click',function(){

    $('#result').html('');

    const nameArtits = document.getElementById('artistName').value;

    const params = {
        media: "music",
        entity: "album",
        term : nameArtits,
        //term: "Arctic Monkeys"
    };


    $.get(
        'https://itunes.apple.com/search',
        params,
        function(data){
            console.log(data);

            data.results.forEach(function(result){
                $("#result").append(
                    `
                    <li class="card mb-3">
                        <div class="row g-0">
                            <div class="col-auto">
                              <img class="imgList" src="${result.artworkUrl100}" alt="Book cover for ${result.artistName}">
                            </div>
                            <div class="col">
                                <div class="card-body">
                                    <h4 class="card-title">${result.artistName}</h4>
                                    <p class="card-text" id="albumName"><b>${result.collectionName}</b>, <small class="text-secondary">${result.primaryGenreName}</small></p>
                                </div>
                            </div>
                        </div>
                    </li>
                   `
                )
            });
        },
        'json'
    );
});
