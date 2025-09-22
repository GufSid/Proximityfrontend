package com.example.Finder.controller;
import com.example.Finder.model.Finder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.Finder.service.ProximityService;

import java.util.Formattable;
import java.util.List;

@RestController
@CrossOrigin
@RequestMapping ("/proximity")
public class ProximityController {

    @Autowired
    private ProximityService proximityService;

    @GetMapping("/v1/search/nearBy")
    public List<Finder> getallbusiness()
    {
        return proximityService.getallbusiness();
    }

    @PostMapping("/v1/add")
    public void addBusiness(Finder business){
        proximityService.addBusiness(business);
    }

    @PutMapping("/v1/update")
    public void updateBusiness(@RequestParam (name = "bid", required = true) long bid,
                               @RequestBody Finder oldrecord)
                               {
        proximityService.updateBusiness(bid, oldrecord);
    }
    @DeleteMapping("/v1/delete")
    public void deleteBusiness(@RequestParam (name = "bid") long bid){
        proximityService.deleteBusiness (bid);
    }

    @GetMapping("/v1/search/{bid}")
    public Finder findBybid (@PathVariable long bid){
        return proximityService.findBybid(bid);
    }

    @GetMapping("/v1/get-location")
    public List <Finder> findBycountry (@RequestParam ("country") String country){
        return proximityService.findBycountry(country);
    }
    @GetMapping("/v1/proximity-search")
    public List <Finder> findBusinessWithinSquare(@RequestParam ("latitude") float latitude,
                                        @RequestParam ("longitude") float longitude,
                                        @RequestParam ("radius") float radius){
            return proximityService.findBusinessWithinSquare(latitude,longitude,radius);
    }

}