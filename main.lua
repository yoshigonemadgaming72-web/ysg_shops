RegisterServerEvent('ysg:character:create')
AddEventHandler('ysg:character:create', function(data)
    print(('Created Character: %s %s'):format(data.firstname, data.lastname))
end)
